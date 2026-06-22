<!--药房医生主界面-->
<template>
<div>
  <div class="topbar">
    <span class="title">药房医生工作站</span>
    <span class="userinfo">
      <div>
        <el-dropdown>
          <el-button style="height: 50px" type="primary">
            <el-icon><User/></el-icon>你好！{{userInfo.name}}
          </el-button>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item>
                <div>
                  <b style="margin-left: 30%;">基本信息</b>
                  <table>
                    <tr>
                      <td><b>编号：</b></td>
                      <td>{{ userInfo.docId }}</td>
                    </tr>
                    <tr>
                      <td><b>姓名：</b></td>
                      <td>{{ userInfo.name }}</td>
                    </tr>
                    <tr>
                      <td><b>名称：</b></td>
                      <td>{{ userInfo.deptName }}</td>
                    </tr>
                    <tr>
                      <td><b>类别：</b></td>
                      <td>{{ userInfo.userType }}</td>
                    </tr>
                    <tr>
                      <td><b>级别：</b></td>
                      <td>{{ userInfo.title }}</td>
                    </tr>
                  </table>
                </div>
              </el-dropdown-item>
              <!--退出登录按钮-->
              <el-dropdown-item divided @click="returnLogin" style="color: red;margin-left: 15%;">退出登录</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>
    </span>
  </div>
  <el-row>
    <el-col :span="16" :offset="4">
      <el-row>
        <el-col :span="12"><div class="div1"><el-icon><OfficeBuilding /></el-icon></div></el-col>
        <el-col :span="12"><div class="div1"><el-icon><Grid /></el-icon></div></el-col>
        <el-col :span="12"><div><el-button type="primary" @click="routeCore">药房处置</el-button></div></el-col>
        <el-col :span="12"><div><el-button type="primary" @click="routeManage">药品管理
        </el-button></div></el-col>
      </el-row>
    </el-col>
  </el-row>
</div>
</template>

<script>
import {Grid, OfficeBuilding} from "@element-plus/icons-vue";

export default {
  components: {OfficeBuilding, Grid},
  data(){
    return{
      userInfo:{},
    }
  },
  created() {
    this.getDocInfo()
  },
  methods: {
    routeCore() {
      this.$router.push('/medicine/core');
    },
    routeManage() {
      this.$router.push('/medicine/manage');
    },
    returnLogin() {
      this.$confirm('是否退出登录?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.$message.success("已退出")
        this.$router.replace('/')
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消'
        })
      })
    },
    getDocInfo() {
      let userInfo = JSON.parse(sessionStorage.getItem("userinfo"))
      this.userInfo=userInfo;
    }
  }
}
</script>

<style scoped>
  .div1{
    margin-top: 100px;
  }
  .topbar{
    background-color: #409EFF;
    width: 100%;
    height: 50px;
  }
  .title{
    font-size: 30px;
    line-height: 50px;
    color: white;
    padding-left: 10%;
  }
  .userinfo{
    float: right;
    margin-right: 40px;
  }
</style>
