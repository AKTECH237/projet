import { Server } from "socket.io";
import type { Server as HttpServer } from "node:http";
declare module "socket.io" {
    interface SocketData {
        userId: string;
        role: string;
    }
}
export declare function initMessagerieSocket(httpServer: HttpServer): Server<import("socket.io").DefaultEventsMap, import("socket.io").DefaultEventsMap, import("socket.io").DefaultEventsMap, any>;
//# sourceMappingURL=messagerie.socket.d.ts.map