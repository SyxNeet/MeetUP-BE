import {
    ExceptionFilter,
    Catch,
    ArgumentsHost,
    HttpException,
    HttpStatus,
    InternalServerErrorException
} from "@nestjs/common";
import { isArray } from "class-validator";

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
    catch(exception: InternalServerErrorException | any, host: ArgumentsHost) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse();
        const request = ctx.getRequest();

        const status =
            exception instanceof HttpException
                ? exception.getStatus()
                : HttpStatus.INTERNAL_SERVER_ERROR;

        /**
         * @description Exception json response
         * @param message
         */

        const responseMessage = (type, message, exception = {}) => {
            response.status(status).json({
                statusCode: status,
                path: request.url,
                errorType: type,
                errorMessage: message,
                exception: exception          
            });
        };

        // Throw an exceptions for either
        // MongoError, ValidationError, TypeError, CastError and Error
        if(isArray(exception)){
            responseMessage("ValidationError", "", exception[0]?.constraints);
        }else if (exception?.response?.message) {
            responseMessage(exception.response.error, exception.response.message);
        } else if (exception?.message?.error) {
            responseMessage("Error", exception.message.error);
        } else {
            responseMessage(exception?.name, exception?.message);
        }
    }
}