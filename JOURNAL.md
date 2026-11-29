# 11-18-26

- switched development to C
- VS code has a handy command for compiling and running a c program

## How the site stays updated

1. Synthesis: Compile reference material
    a. synthesize date & time information
    b. convert any input files based on conversion templates
    c. fetch any required information from external sources
2. Injection:
    a. put all synthesized files into their relevant directories
    b. global injections
    c. local injections
3. Update: update the public site repository


# Potential Architectures
- Do all of this using a single executable. Obfuscated, have to worry about a build system maybe to keep it all together.
- Create several executables and use a central shell script to do the actual build. Much more versatile for compiling the information into different file types.
