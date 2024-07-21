"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EStatusOrder = exports.EStatus = void 0;
var EStatus;
(function (EStatus) {
    EStatus["waitingForApproval"] = "waitingForApproval";
    EStatus["verifying"] = "verifying";
    EStatus["approved"] = "approved";
    EStatus["disbursed"] = "disbursed";
    EStatus["finish"] = "finish";
    EStatus["stop"] = "stop";
    EStatus["delete"] = "delete";
    EStatus["draft"] = "draft";
    EStatus["sendcreate"] = "sendcreate";
    EStatus["sending"] = "sending";
    EStatus["sended"] = "sended";
    EStatus["senderor"] = "senderor";
})(EStatus || (exports.EStatus = EStatus = {}));
var EStatusOrder;
(function (EStatusOrder) {
    EStatusOrder["draft"] = "draft";
    EStatusOrder["created"] = "created";
    EStatusOrder["processing"] = "processing";
    EStatusOrder["success"] = "success";
})(EStatusOrder || (exports.EStatusOrder = EStatusOrder = {}));
//# sourceMappingURL=status.enum.js.map