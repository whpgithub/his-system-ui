<!--医技医生——医技工作站主页组件-->
<template>
	<div>
		<!--顶部导航栏-->
		<div class="topbar">
			<span class="title">医技医生工作站</span>
			<span class="userinfo">
				<!--用户信息展示-->
				<el-dropdown>
					<el-button style="height: 50px" type="primary" class="el-icon-user">
						<el-icon><User /></el-icon>你好！{{DocInfo.name}}
					</el-button>
					<template #dropdown>
						<el-dropdown-menu>
						<el-dropdown-item>
							<div>
								<b style="margin-left: 30%;">基本信息</b>
								<table>
									<tr>
										<td><b>编号：</b></td>
										<td>{{ DocInfo.docId }}</td>
									</tr>
									<tr>
										<td><b>姓名：</b></td>
										<td>{{ DocInfo.name }}</td>
									</tr>
									<tr>
										<td><b>部门：</b></td>
										<td>{{ DocInfo.deptName }}</td>
									</tr>
									<tr>
										<td><b>类别：</b></td>
										<td>{{ DocInfo.userType }}</td>
									</tr>
									<tr>
										<td><b>级别：</b></td>
										<td>{{ DocInfo.title }}</td>
									</tr>
								</table>
							</div>
						</el-dropdown-item>
						<!--退出登录按钮-->
						<el-dropdown-item divided @click="returnLogin" style="color: red;margin-left: 15%;">退出登录</el-dropdown-item>
					</el-dropdown-menu>
					</template>
				</el-dropdown>
			</span>
		</div>

		<!--功能界面-->
		<el-row>
			<el-col :span="16" :offset="4">
        <el-row>
          <el-col :span="12"><div class="div1"><el-icon><OfficeBuilding /></el-icon></div></el-col>
          <el-col :span="12"><div class="div1"><el-icon><Avatar /></el-icon></div></el-col>
          <el-col :span="12"><div><el-button type="primary" @click="PatientTesting">患者检验</el-button></div></el-col>
          <el-col :span="12"><div><el-button type="primary" @click="MedicalManage">医技管理</el-button></div></el-col>
        </el-row>
			</el-col>
		</el-row>
	</div>
</template>
<style>

</style>
<script>
  import {ArrowLeft, Avatar, Checked, OfficeBuilding, User, WalletFilled} from "@element-plus/icons-vue";
	export default {
    components: {Avatar, Checked, OfficeBuilding, WalletFilled, ArrowLeft, User},
		data() {
			return {
				DocInfo: {},
			}
		},
		created() {
			this.getDocInfoFuc()
		},
		methods: {
			PatientTesting() {
				this.$router.push('/checkout/core')
			},
			MedicalManage() {
				this.$router.push('/checkout/manage')
			},
			returnLogin() {
				this.$confirm('确认退出登录?', '提示', {
					confirmButtonText: '确定',
					cancelButtonText: '取消',
					type: 'warning'
				}).then(() => {
					this.$message.success("已退出")
					this.$router.replace('/')
				}).catch(() => {
					this.$message({
						type: 'info',
						message: '已取消！'
					})
				})
			},

			getDocInfoFuc() {
				let userinfo = sessionStorage.getItem("userinfo");
				this.DocInfo=JSON.parse(userinfo);
			}
		}
	}
</script>
<style>
	.topbar{
		background-color: #409EFF;
		width: 100%;
		height: 50px;
	}
	.title{
		font-size: 25px;
		line-height: 50px;
		color: white;
		margin-left: 5%;
	}
	.userinfo{
		float: right;
		margin-right: 5%;
	}
	.div1 {
		font-size: 400%;
		margin-top: 100px;
	}
</style>
