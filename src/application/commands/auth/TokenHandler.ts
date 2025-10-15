import { TokenCommand } from "./TokenCommand.js";

export class TokenHandler {
    constructor(
    ) {}

    async execute(cmd: TokenCommand): Promise<{ accessToken: string; refreshToken: string }> {
        const { email, password } = cmd;

        //  Implement authentication logic
        return null as any;
    }
}
