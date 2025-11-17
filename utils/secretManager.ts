import * as crypto from "crypto";

export class SecretManager {
  private secretKey: string;

  constructor() {
    const env = process.env.ENV || "QA";
    if (env === "QA") {
      this.secretKey = process.env.SECRET_KEY_QA || "";
    } else if (env === "CERT") {
      this.secretKey = process.env.SECRET_KEY_CERT || "";
    } else {
      throw new Error(`Ambiente desconocido: ${env}`);
    }
  }

  getEncryptedKey(): string {
    if (!this.secretKey) {
      throw new Error("Clave secreta no configurada");
    }
    const hash = crypto.createHash("sha256");
    hash.update(this.secretKey);
    return hash.digest("hex");
  }
}
