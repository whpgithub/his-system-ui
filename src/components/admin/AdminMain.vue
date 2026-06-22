<!--系统管理员——管理员主页面-->
<template>
  <el-container class="main">
    <el-main >
      <el-row>
        <el-col :span="2" :offset="19">
          <div class="topImg">
            <el-image
              style="width: 30px; height: 30px;cursor: pointer;"
              :src="quitimg"
              @click="logout">
            </el-image>
          </div>
        </el-col>
      </el-row>
      <el-row >
        <el-col :span="12" :offset="4" class="bd1">
          <div>
            <p style="font-size: 30px;text-indent:55%;text-align: left;">
              管理员管理
            </p>
          </div></el-col>
        <el-col :span="4" class="bd2">
          <div class="quit" style="height: 100px">
            <el-image
              style="width: 60px; height: 60px;margin-top: 20px;margin-right: 10px"
              :src="mainmenu"></el-image>
          </div>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="16" :offset="4"  style="border-style: solid;border-width: 2px;border-top-width: 0;border-color: #009dff">
          <el-row style="margin-top: 50px;">
            <el-col :span="6" v-for="(List,index) in ListType" :key="List">
              <router-link :to="'/admin'+routes[index]">
                <div>
                  <el-image
                    style="width: 80px; height: 80px"
                    :src="url[index]">
                  </el-image><br>{{List}}
                </div>
              </router-link>
            </el-col>
          </el-row>
        </el-col>
      </el-row>
    </el-main>
  </el-container>
</template>
<script>
  export default {
      name: "AdminMain",
      data() {
          return {
              ListType: ['科室管理', '用户管理', '挂号级别管理'],
              routes:['/dept','/doc','/reg'],
              url: [
                    require('@/assets/科室.png'),
                    require('@/assets/用户图标.png'),
                    require('@/assets/医院挂号.png'),
              ],
              quitimg: require('@/assets/+退出.png'),
              mainmenu: require('@/assets/管理员图标.png')
          }
      },
      methods:{
        // 退出登录
        logout() {
          this.$confirm('确认退出登录？', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
          }).then(() => {
            this.$message.success("已退出")
            window.sessionStorage.removeItem("token");
            window.sessionStorage.removeItem("userinfo");
            this.$router.replace({
              path: '/'
            })
          }).catch(() => {
            this.$message({
              type: 'info',
              message: '已取消！'
            });
          });
        },
      }
  }
</script>
<style>
  a{
    text-decoration: none;
  }
  .topImg{
    text-align: left;
  }
  .bd1{
    border-style: solid;
    border-width: 2px;
    border-right-width: 0;
    border-color: #009dff;
  }
  .bd2{
    border-style: solid;
    border-width: 2px;
    border-left-width: 0;
    border-color: #009dff;
  }
  .quit{
    text-align: right;
  }
</style>
