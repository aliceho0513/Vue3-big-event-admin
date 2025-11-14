<script setup>
import { artGetChannelsService } from '@/api/article'
import { ref } from 'vue'

const model = defineModel()

const channelList = ref({})
const getChannelList = async () => {
  const res = await artGetChannelsService()
  channelList.value = res.data.data
}

getChannelList()
</script>

<template>
  <el-select v-model="model" placeholder="Select" style="width: 150px">
    <el-option
      v-for="channel in channelList"
      :key="channel.id"
      :label="channel.cate_name"
      :value="channel.id"
    ></el-option>
  </el-select>
</template>
