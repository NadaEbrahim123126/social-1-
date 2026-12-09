import bcrypt from "bcrypt";

export const hash = async (
    plaintext: string,
    salt: number = 10,
    minor: "a" | "b" = "b"
): Promise<string> => {
    const saltRound = await bcrypt.genSalt(salt, minor)
    return await bcrypt.hash(plaintext, saltRound)
}

export const compare = async (
    plaintext: string,
    ciphertext: string
): Promise<boolean> => {
    return await bcrypt.compare(plaintext, ciphertext)
}