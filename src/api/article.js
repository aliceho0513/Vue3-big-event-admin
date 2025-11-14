import request from '@/utils/request'

export const artGetChannelsService = () => {
  return request.get('/my/cate/list')
}

export const artAddChannelsService = (data) => {
  return request.post('/my/cate/add', data)
}

export const artEditChannelsService = (data) => {
  return request.put('/my/cate/info', data)
}

export const artDelChannelsService = (id) => {
  return request.delete('/my/cate/del', {
    params: { id }
  })
}

export const artGetCListService = (params) => {
  return request.get('/my/article/list', {
    params
  })
}

export const artPublishService = (data) => {
  return request.post('/my/article/add', data)
}

export const artGetDetailService = (id) => {
  return request.get('/my/article/info', {
    params: { id }
  })
}

export const artEditService = (data) => {
  return request.put('/my/article/info', data)
}

export const artDelService = (id) =>
  request.delete('/my/article/info', { params: { id } })
