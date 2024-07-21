export enum EStatus {
    waitingForApproval = 'waitingForApproval',
    verifying = 'verifying',
    approved = 'approved',
    disbursed = 'disbursed',
    finish = 'finish',
    stop = 'stop',
    delete = 'delete',
    draft = 'draft',
    // Job
    sendcreate = 'sendcreate',
    sending = 'sending',
    sended = 'sended',
    senderor = 'senderor',
}

export enum EStatusOrder {
    draft = 'draft',
    created = 'created',
    processing = 'processing',
    success = 'success',
}