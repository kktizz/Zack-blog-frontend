import request from "./request.js";

//上传文件
export function  uploadFile(file) {

    const formData = new FormData();

    formData.append("file", file);

    return request.post("/file/upload", formData, {
        timeout:120000
    })
}
