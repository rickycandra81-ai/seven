"""Disassemble executable ELF sections from a Seven APK into one ZIP per ABI."""

import argparse
import hashlib
import io
import json
from collections import defaultdict
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile

import capstone as cs
from elftools.elf.elffile import ELFFile
from elftools.elf.sections import SymbolTableSection


ARCHITECTURES = {
    "EM_AARCH64": (cs.CS_ARCH_ARM64, cs.CS_MODE_LITTLE_ENDIAN),
    "EM_ARM": (cs.CS_ARCH_ARM, cs.CS_MODE_ARM),
    "EM_386": (cs.CS_ARCH_X86, cs.CS_MODE_32),
    "EM_X86_64": (cs.CS_ARCH_X86, cs.CS_MODE_64),
}


def arm_modes(elf):
    """Find ARM/Thumb/data boundaries using any retained symbols."""
    symbols = defaultdict(dict)
    for table in elf.iter_sections():
        if not isinstance(table, SymbolTableSection):
            continue
        for symbol in table.iter_symbols():
            section = symbol["st_shndx"]
            if not isinstance(section, int):
                continue
            value = symbol["st_value"]
            mapping = symbol.name.split(".", 1)[0]
            if mapping in ("$a", "$t", "$d"):
                symbols[section][value] = mapping[1]
            elif symbol["st_info"]["type"] == "STT_FUNC":
                symbols[section].setdefault(value & ~1, "t" if value & 1 else "a")
    return symbols


def render_instructions(output, disassembler, data, start):
    end = start
    for address, size, mnemonic, operands in disassembler.disasm_lite(data, start):
        output.write(f"{address:016x}  {mnemonic:<12} {operands}\n")
        end = address + size
    if end < start + len(data):
        render_data(output, data[end - start :], end)


def render_data(output, data, start):
    for offset in range(0, len(data), 16):
        operands = ", ".join(f"0x{value:02x}" for value in data[offset : offset + 16])
        output.write(f"{start + offset:016x}  .byte        {operands}\n")


def disassemble(output, payload, member):
    elf = ELFFile(io.BytesIO(payload))
    machine = elf.header["e_machine"]
    arch, mode = ARCHITECTURES[machine]
    disassembler = cs.Cs(arch, mode)
    disassembler.skipdata = True
    is_arm = machine == "EM_ARM"
    modes = arm_modes(elf) if is_arm else {}
    thumb = cs.Cs(cs.CS_ARCH_ARM, cs.CS_MODE_THUMB) if is_arm else None
    if thumb is not None:
        thumb.skipdata = True
    output.write(f"# {member}\n# {machine}; Capstone {cs.__version__}\n")
    sections = []
    for index, section in enumerate(elf.iter_sections()):
        if not section["sh_flags"] & 0x4:
            continue
        start = section["sh_addr"]
        data = section.data()
        end = start + len(data)
        sections.append({"name": section.name, "address": hex(start), "bytes": len(data)})
        output.write(f"\n# {section.name} at {start:#x}, {len(data)} bytes\n")
        if not is_arm:
            render_instructions(output, disassembler, data, start)
            continue

        # Android armeabi-v7a code commonly uses Thumb. PLT and startup
        # sections are decoded as ARM until a symbol declares another mode.
        default = "t" if section.name.startswith(".text") else "a"
        points = {start: default}
        points.update(
            (address, kind)
            for address, kind in modes.get(index, {}).items()
            if start <= address < end
        )
        bounds = sorted(points)
        for left, right in zip(bounds, bounds[1:] + [end]):
            kind = points[left]
            output.write(f"# {left:#x}: {kind}\n")
            block = data[left - start : right - start]
            if kind == "d":
                render_data(output, block, left)
            else:
                render_instructions(output, thumb if kind == "t" else disassembler, block, left)
    return {
        "path": member,
        "machine": machine,
        "sha256": hashlib.sha256(payload).hexdigest(),
        "sections": sections,
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("apk", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    args.output.mkdir(parents=True, exist_ok=True)
    inventory = []
    with ZipFile(args.apk) as apk:
        by_abi = defaultdict(list)
        for member in apk.namelist():
            parts = member.split("/")
            if len(parts) == 3 and parts[0] == "lib" and member.endswith(".so"):
                by_abi[parts[1]].append(member)
        for abi, members in sorted(by_abi.items()):
            archive = args.output / f"{abi}.zip"
            temporary = archive.with_suffix(".zip.incomplete")
            with ZipFile(temporary, "w", compression=ZIP_DEFLATED, compresslevel=6) as result:
                for member in sorted(members):
                    name = Path(member).name + ".asm"
                    with result.open(name, "w") as entry:
                        with io.TextIOWrapper(entry, encoding="utf-8", newline="\n") as output:
                            inventory.append(disassemble(output, apk.read(member), member))
                    print(member, flush=True)
            temporary.replace(archive)
    (args.output / "inventory.json").write_text(
        json.dumps(inventory, indent=2) + "\n", encoding="utf-8"
    )


if __name__ == "__main__":
    main()
