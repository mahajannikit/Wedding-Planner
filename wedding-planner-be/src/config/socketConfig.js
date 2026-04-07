/* eslint-disable no-console */
import { Server as SocketIOServer } from "socket.io";
import { SOCKET_EVENT } from "../lib/events.constant";
import { USER_TYPE } from "../lib/auth.constant";
import { resolveMessage } from "../utils/messageResolver";

class SocketManager {
  constructor() {
    this.io = null;
    this.adminNamespace = null;
  }

  init(server) {
    this.io = new SocketIOServer(server, {
      cors: { origin: "*" },
    });

    this.initAdminNamespace();
    this.initDefaultNamespace();

    return this.io;
  }

  initAdminNamespace() {
    this.adminNamespace = this.io.of("/admin");
    this.adminNamespace.on("connection", (socket) => {
      console.log(`Admin Connected ${socket.id}`);
    });
  }

  initDefaultNamespace() {
    this.io.on("connection", (socket) => {
      console.log(`New connection: ${socket.id}`);
      const { userType, vendorId } = socket.handshake.query;

      if (userType === USER_TYPE.VENDOR) {
        socket.join(`vendor-${vendorId}`); // Join a room specific to the vendor
      }

      this.setupEventListeners(socket, vendorId);
    });
  }

  setupEventListeners(socket, vendorId) {
    socket.on(SOCKET_EVENT.VENDOR_REGISTERED, (data) => {
      this.emitNotification(USER_TYPE.ADMIN, {
        ...data,
        message: resolveMessage("notification.vendorRegistered"),
      });
    });

    socket.on(SOCKET_EVENT.VENDOR_UPDATE_REQUEST, (data) => {
      this.emitNotification(USER_TYPE.ADMIN, {
        ...data,
        message: resolveMessage("notification.vendorUpdateRequest", {
          name: data.name,
        }),
      });
    });

    socket.on(SOCKET_EVENT.USER_ADDED_ENQUIRY, (data) => {
      this.emitNotification(
        USER_TYPE.VENDOR,
        {
          ...data,
          message: `Congratulations, you have got a new enquiry from ${data.userName}`,
        },
        vendorId
      );
    });

    socket.on(SOCKET_EVENT.USER_ADDED_REVIEW, (data) => {
      this.emitNotification(
        USER_TYPE.VENDOR,
        {
          ...data,
          message: `Hello, you have got a new review from ${data.userName}, please read it.`,
        },
        vendorId
      );
    });

    socket.on(SOCKET_EVENT.VENDOR_APPROVED, (data) => {
      this.emitNotification(
        USER_TYPE.VENDOR,
        {
          ...data,
          message:
            "Congratulations, your profile is got approved, please continue your journey.",
        },
        vendorId
      );
    });

    socket.on("disconnect", () => {
      console.log(`Disconnected: ${socket.id}`);
    });
  }

  emitNotification(userType, data, vendorId = null) {
    switch (userType) {
      case USER_TYPE.ADMIN:
        this.adminNamespace.emit(SOCKET_EVENT.NOTIFICATION, data);
        break;
      case USER_TYPE.VENDOR:
        this.io.to(`vendor-${vendorId}`).emit(SOCKET_EVENT.NOTIFICATION, data);
        break;
      default:
        console.error("Invalid user type for notification");
    }
  }

  getIO() {
    if (!this.io) {
      throw new Error("Socket.io not initialized!");
    }
    return this.io;
  }
}

const socketManager = new SocketManager();
export default socketManager;
