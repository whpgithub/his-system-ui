<!--药房医生——药房处置组件-->
<template>
  <!--顶部导航条-->
  <div class="topbar">
    <span>
      <div class="home">
				<el-button style="height: 50px" icon="el-icon-s-home" type="primary" @click="returnMain">
					<el-icon>
						<HomeFilled />
					</el-icon>
					主菜单
				</el-button>
			</div>
    </span>
    <span class="title">欢迎来到患者药房科</span>
    <span class="user">欢迎您！{{ username }}</span>
  </div>
  <!--患者药品操作区-->
  <el-row style="margin-top: 40px">
    <el-col :span="6">
      <el-input clearable placeholder="请输入患者名称" v-model.trim="name" type="text" style="width: 80%"></el-input>
    </el-col>
    <el-col :span="6">
      <el-input clearable placeholder="请输入患者病历号" v-model.trim="patientId" type="text" style="width: 80%"></el-input>
    </el-col>
    <el-col :span="4">
      <el-button @click="search" type="primary"><el-icon><Search /></el-icon>查询</el-button>
    </el-col>
    <el-col :span="4">
      <el-button @click="refresh" type="primary"><el-icon><Refresh /></el-icon>刷新</el-button>
    </el-col>
    <el-col :span="4">
      <el-button @click="clear" type="primary"><el-icon><RefreshLeft /></el-icon>清空</el-button>
    </el-col>
  </el-row>

  <!--患者执行药品详情-->
  <el-col :span="24">
    <div>
      <el-table :data="patientlist" border>
        <el-table-column prop="recordId" label="病历号" width="100"></el-table-column>
        <el-table-column prop="name" label="姓名" width="100"></el-table-column>
        <el-table-column label="操作" width="100" >
          <template #default="scope">
            <el-popover placement="right" :width="800" trigger="click">
              <template #reference>
                <el-button style="margin-right: 16px" @click="selectbyrecordid(scope.row)">查看</el-button>
              </template>
              <el-table :data="consumelist">
                <el-table-column prop="costName" label="项目名称" width="150"></el-table-column>
                <el-table-column label="付费状态" width="100">
                  <template #default="scope">
                    {{scope.row.payment>0?"已付款":"未付款"}}
                  </template>
                </el-table-column>
                <el-table-column prop="type" label="类型" width="150"></el-table-column>
                <el-table-column prop="execute" label="检查状态" width="100">
                  <template #default="scope">
                    {{scope.row.execute===0?"未执行":"已执行"}}
                  </template>
                </el-table-column>
                <el-table-column label="操作" width="250">
                  <template #default="scope">
                    <el-button v-if="scope.row.execute===0" size="small" type="primary" @click="start(scope.row)">发药</el-button>
                    <el-button v-if="scope.row.execute===1" size="small" type="primary" disabled>成功</el-button>
                    <el-button size="small" type="danger" @click="insertTemp(scope.row)" style="margin-left: 5px" :disabled="scope.row.execute===0">退药</el-button>
                  </template>
                </el-table-column>
              </el-table>
            </el-popover>
          </template>
        </el-table-column>
        <el-table-column></el-table-column>
      </el-table>
    </div>
  </el-col>
</template>

<script>
	import http from "@/axios/http";
  import {Refresh, RefreshLeft, Search} from "@element-plus/icons-vue";

	export default {
		name: "MedicineCore",
    components: {RefreshLeft, Refresh, Search},
		data() {
			return {
				DocInfo: {},
				status: '确认发药',
        username:'',
				name: '',
				num: 10,
				tableData: [],
				input: '',
				value1: '',
        patientId: '',
        patientlist:[],
        consumelist:[],
        AllPatientList:[],
			}
		},
		created() {
      this.loadPatient();
			this.getDocInfoFuc();
		},
		methods: {
      start(row){
        http.get('/medicines/start/'+row.id).then(response => {
          if (response.data.code === "SUCCESS") {
            this.$message.success("执行中")
            this.selectbyrecordid(row)
          } else {
            this.$message.error(response.data.msg)
          }
        })
      },
      insertTemp(row) {
        http.get('/medicines/back/'+row.id).then(response => {
          if (response.data.code === "SUCCESS") {
            this.$message.success("退药中")
            this.selectbyrecordid(row)
          } else {
            this.$message.error(response.data.msg)
          }
        })
      },

      clear() {
        this.patientId = ''
        this.name = ''
      },

			// 获取用户信息
			getDocInfoFuc() {
				let docinfo = sessionStorage.getItem("userinfo");
        this.DocInfo=JSON.parse(docinfo);
        this.username=this.DocInfo.name;
			},

			change(index, row) {
				if (row.takeMed === 1) {
					this.status = '已发药'
					return 'danger'
				} else {
					this.status = '确认发药'
					return 'primary'
				}
			},

      refresh() {
        this.patientId = ''
        this.name = ''
        this.loadPatient()
      },

      // 获取数据
      loadPatient() {
        http.get('/medicines/').then(response => {
          if (response.data.code === "SUCCESS") {
            this.patientlist = response.data.data
            this.AllPatientList = response.data.data
          } else {
            this.$message.error("身份过期，请重新登录")
            this.$router.push("/")
          }
        })
      },

      // 根据recordid获取数据
      selectbyrecordid(item) {
        http.get("/medicines/"+item.recordId).then(response => {
          if (response.data.code === "SUCCESS") {
            this.consumelist = response.data.data
          } else {
            this.$message.error("身份过期，请重新登录")
            this.$router.push("/")
          }
        })
      },

			returnMain() {
        this.$router.push('/medicine')
			},

      search() {
        let newArray = this.AllPatientList.filter(array => array.name.includes(this.name))
        newArray = newArray.filter(array => array.recordId.toString().includes(this.patientId))
        this.patientlist = newArray
      },
		}
	}
</script>

<style scoped>
  .topbar{
    background-color: #409EFF;
    width: 100%;
    height: 50px;
  }
  .home{
    float: left;
    margin-left: 5%;
  }
  .title{
    font-size: 25px;
    line-height: 50px;
    color: white;
  }
  .user{
    float: right;
    margin-right: 5%;
    line-height: 50px;
    color: white;
  }
</style>
