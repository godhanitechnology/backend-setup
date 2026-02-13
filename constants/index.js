const { Success, Error, badRequest, InternalServerError } = require("../helpers/responseHelpers");

exports.YYYY_MM_DD_HH_mm_ss = "YYYY-MM-DD HH:mm:ss"

exports.handleServiceResponse = (res, data, fallbackMessage = "Something went wrong") => {
    switch (data.status) {
        case 1:
            return Success(res, data.data, data.description);
        case 2:
            return Error(res, data.description || fallbackMessage);
        case 3:
            return badRequest(res, data.description || fallbackMessage);
        case 4:
            return InternalServerError(res, data.description || fallbackMessage);
        default:
            return InternalServerError(res, fallbackMessage);
    }
};