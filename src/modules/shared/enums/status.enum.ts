export enum EStatus {
    // user
    waitingForApproval = 'waitingForApproval',
    verifying = 'verifying',
    approved = 'approved',
    disbursed = 'disbursed',
    finish = 'finish',
    // item
    // Job
    sendcreate = 'sendcreate',
    sending = 'sending',
    sended = 'sended',
    senderor = 'senderor',
    // default
    stop = 'stop',
    delete = 'delete',
    draft = 'draft',
}

export enum EStatusOrder {
    draft = 'draft',
    created = 'created',
    processing = 'processing',
    success = 'success',
}