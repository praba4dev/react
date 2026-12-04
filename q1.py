transcription
---------------------------
templete_dna=input("Enter DNA Template Stand:").upper().strip()

valid_bases={"A","T","C","G"}

if templete_dna=="":
    print("Enpty Input:")
elif not set(templete_dna).issubset(valid_bases):
    print("invalid input")
else:
    com={"A":"U","T":"A","C":"G","G":"C"}
    comlement=""
    for base in templete_dna:
        comlement=comlement+com[base]
    print("Template Stand:",templete_dna)
    print("Transcrpt Stand:",comlement)

teranslations
-----------------------------------
codon_table={
    "UUU": "F", "UUC": "F", 
    "UUA": "L", "UUG": "L",

    "UCU": "S", "UCC": "S",
    "UCA": "S", "UCG": "S",

    "UAU": "Y", "UAC": "Y",
    "UAA": "Stop", "UAG": "Stop",

    "UGU": "C", "UGC": "C",
    "UGA": "Stop", "UGG": "W",

    "CUU": "L", "CUC": "L",
    "CUA": "L", "CUG": "L",

    "CCU": "P", "CCC": "P",
    "CCA": "P", "CCG": "P",

    "CAU": "H", "CAC": "H",
    "CAA": "Q", "CAG": "Q",

    "CGU": "R", "CGC": "R",
    "CGA": "R", "CGG": "R",

    "AUU": "I", "AUC": "I",
    "AUA": "I", "AUG": "M",

    "ACU": "T", "ACC": "T",
    "ACA": "T", "ACG": "T",

    "AAU": "N", "AAC": "N",
    "AAA": "K", "AAG": "K",

    "AGU": "S", "AGC": "S",
    "AGA": "R", "AGG": "R",

    "GUU": "V", "GUC": "V",
    "GUA": "V", "GUG": "V",

    "GCU": "A", "GCC": "A",
    "GCA": "A", "GCG": "A",

    "GAU": "D", "GAC": "D",
    "GAA": "E", "GAG": "E",

    "GGU": "G", "GGC": "G",
    "GGA": "G", "GGG": "G"
}

mrna=input("enter:").upper().strip()
if mrna=="":
    print("EMpty")
elif not set(mrna).issubset({"A","U","C","G"}):
    print("Invalid")
else:
    protien=[]
    for i in range(0,len(mrna)-2,3):#if you want you can change like this for i in range(0,len(mrna),3):

        codons=mrna[i:i+3]
        amino_acid=codon_table[codons]

        if(amino_acid=="stop"):
            break
        protien.append(amino_acid) #bug is in the line previous code
    print(mrna)
    print(protien)


transition and transvations
--------------------------------------------
orginal="ATGCCGTA"
mutated="AGGTCATA"

purines=["A","G"]
pyrimidines=["C","T"]

transition=0
transversion=0

for i in range(len(orginal)):
    if orginal[i]!=mutated[i]:
        if(orginal[i] in purines and mutated[i] in purines) or \
        (orginal[i] in pyrimidines and mutated[i] in pyrimidines):
            transition +=1
            print("Transision at position:",i+1,":",orginal[i],"->",mutated[i])
        else:
            transversion +=1
            print("Transvation at position:",i+1,":",orginal[i],"->",mutated[i])
print("Totle transition:",transition)
print("Total trasvation:",transversion)

