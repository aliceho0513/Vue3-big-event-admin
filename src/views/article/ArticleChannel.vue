<script setup lang="ts">
import { ref } from 'vue'
import { artGetChannelsService, artDelChannelsService } from '@/api/article'
import { Edit, Delete } from '@element-plus/icons-vue'
import ChannelEdit from './component/ChannelEdit.vue'

const loading = ref(false)
const dialog = ref()

const channelList = ref([])
const getChannelList = async () => {
  loading.value = true
  const res = await artGetChannelsService()
  channelList.value = res.data.data
  loading.value = false
}
getChannelList()

const onEditChannel = (row) => {
  dialog.value.open(row)
}
const onAddChannel = () => {
  dialog.value.open({})
}

const onDeleteChannel = async (row) => {
  await ElMessageBox.confirm('確認刪除?', '溫興提示', {
    type: 'warming',
    confirmButtonTex: '確認',
    cancelButtonText: '取消'
  })
  await artDelChannelsService(row.id)
  ElMessage.success('刪除成功')
  getChannelList()
}

const onSuccess = () => {
  getChannelList()
}
</script>

<template>
  <PageContainer title="文章分類">
    <template #extra>
      <el-button @click="onAddChannel">添加分類</el-button>
    </template>
    <el-table v-loading="loading" :data="channelList" style="width: 100%">
      <el-table-column type="index" label="序號" width="100" />
      <el-table-column prop="cate_name" label="分類名稱" />
      <el-table-column prop="cate_alias" label="分類別名" />
      <el-table-column label="操作" width="150">
        <template #default="{ row }">
          <el-button
            @click="onEditChannel(row)"
            circle
            plain
            type="primary"
            :icon="Edit"
          ></el-button>
          <el-button
            @click="onDeleteChannel(row)"
            circle
            plain
            type="danger"
            :icon="Delete"
          ></el-button>
        </template>
      </el-table-column>
    </el-table>
    <ChannelEdit ref="dialog" @success="onSuccess"></ChannelEdit>
  </PageContainer>
</template>
