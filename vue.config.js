const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  //这个配置选项告诉Vue CLI在构建过程中对依赖进行转译。通常，这是针对npm包中的ES6代码，Vue CLI会自动对这些包进行转译以确保其兼容性。
  transpileDependencies: true,
  // 这个配置选项告诉Vue CLI在保存文件时不执行eslint检查。
  lintOnSave:false
})
