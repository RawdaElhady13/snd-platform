


export interface ResponseError {
    error: ErrorSchema;
}

interface ErrorSchema {
    status_code: number;
    message: string;
    ok: boolean;
}

export interface ResponseData<T> {
    data: T[];
}