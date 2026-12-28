import request from "./request.js";

//分页查询全部博客
export function  getBlogList(page = 1, size = 10) {
    return request({
        url: '/blog',
        method: 'get',
        params: {
            page,
            size
        }
    })
}

//根据博客id查询博客
export function  getBlogById(blogId) {
    return request({
        url: `/blog/detail/${blogId}`,
        method: 'get'
    })
}
//查询自己博客
export function  getMyBlogs(page = 1, size = 10) {
    return request({
        url: '/blog/my',
        method: 'get',
        params: {
            page,
            size
        }
    })
}
//发布新增博客
export function  createBlog(data) {
    return request({
        url: '/blog',
        method: 'post',
        data
    })
}
//更新博客

export function  updateBlog(blogId, data) {
    return request({
        url: `/blog/${blogId}`,
        method: 'put',
        data
    })
}
//删除博客
export function  deleteBlog(blogId) {
    return request({
        url: `/blog/${blogId}`,
        method: 'delete'
    })
}
