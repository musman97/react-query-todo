import { createApiHandler } from "./common";
import { BaseUrl } from "./constants";

export const ApiHandler = createApiHandler({
    baseUrl: BaseUrl,
    addAuthHeader: false,
    rejectOnError: true,
});
