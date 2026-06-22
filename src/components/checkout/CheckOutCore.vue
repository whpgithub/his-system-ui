<!--医技医生——患者检验组件-->
<template>
	<div>
    <div class="topbar">
      <span class="home">
        <div>
					<el-button style="height: 50px" icon="el-icon-s-home" type="primary" @click="menu">
            <el-icon><HomeFilled /></el-icon>
            主菜单
          </el-button>
				</div>
      </span>
      <span class="title">欢迎来到患者检验科</span>
      <span class="userinfo">您好！{{ name1 }}</span>
    </div>

    <!--功能操作-->
		<el-row style="margin-top: 40px">
			<el-col :span="6">
				<el-input clearable placeholder="请输入患者名称" v-model.trim="name" type="text" style="width: 80%"></el-input>
			</el-col>
			<el-col :span="6">
				<el-input clearable placeholder="请输入患者病历号" v-model.trim="keywords" type="text" style="width: 80%"></el-input>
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

		<el-col :span="24">
			<div>
        <el-table :data="patientlist" border>
          <el-table-column prop="recordId" label="病历号" width="100"></el-table-column>
          <el-table-column prop="name" label="姓名" width="100"></el-table-column>
          <el-table-column label="操作" width="100" >
            <template #default="scope">
              <el-popover placement="right" :width="600" trigger="click">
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
                  <el-table-column prop="execute" label="检查状态" width="100">
                    <template #default="scope">
                      {{scope.row.execute===0?"未执行":"已执行"}}
                    </template>
                  </el-table-column>
                  <el-table-column label="操作" width="220" header-align="center">
                    <template #default="scope">
                      <el-button v-if="scope.row.execute===0" size="small" type="primary" @click="start(scope.row)">开始</el-button>
                      <el-button v-if="scope.row.execute===1" size="small" type="danger" disabled>成功</el-button>
                      <el-button size="small" type="danger" @click="updatebackid(scope.row)" style="margin-left: 5px" :disabled="scope.row.execute===0">取消检查</el-button>
                      <el-button size="small" type="primary" @click="insertTemp(scope.row)" style="margin-left: 5px" :disabled="scope.row.execute===0">录入</el-button>
                    </template>
                  </el-table-column>
                </el-table>
              </el-popover>
            </template>
          </el-table-column>
          <el-table-column></el-table-column>
        </el-table>
        <el-dialog title="录入检查结果" v-model="inputVisible" width="40%">
          <el-input v-model.trim="checkdto.results" placeholder="请输入检查结果" style="width: 60%"></el-input>
          <el-button type="primary" @click="insertResults">确认</el-button>
          <el-button type="primary" @click="inputVisible=false">关闭</el-button>
        </el-dialog>
			</div>
		</el-col>
	</div>
</template>

<script>
	import http from "@/axios/http"
  import {rowProps} from "element-plus";
  import {HomeFilled, Refresh, RefreshLeft, Search, User} from "@element-plus/icons-vue";
	export default {
		name: "CheckOutCore",
    components: {RefreshLeft, Refresh, Search, HomeFilled, User},
    computed: {
      rowProps() {
        return rowProps
      }
    },
		data() {
			return {
				name: '',
				name1: '',
				getDocInfo: [],
				temp: '',
				table: false,
        checkdto:{
          id:"",
          results: '',
        },
				outerVisible: false,
				inputVisible: false,
        templist:{},
        consumelist:[],
        patientlist:[],
        AllPatientList:[],
				keywords: '',
			}
		},
		created() {
			this.loadPatient()
			this.getDocInfoFuc()
		},
		methods: {
			  start(row){
			    console.log(row)
          http.get('/checkouts/start/'+row.id).then(response => {
            if (response.data.code === "SUCCESS") {
              this.$message.success("执行中")
              this.selectbyrecordid(row)
            } else {
              this.$message.error(response.data.msg)
            }
          })
			  },
      // 清空
			clear() {
				this.keywords = ''
				this.name = ''
			},
      // 获取用户信息
			getDocInfoFuc() {
				let item = sessionStorage.getItem("userinfo");
				this.getDocInfo[0] = JSON.parse(item)
				this.name1 = this.getDocInfo[0].name
			},

      // 获取数据
			loadPatient() {
				http.get('/checkouts/').then(response => {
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
        http.get("/checkouts/"+item.recordId).then(response => {
          if (response.data.code === "SUCCESS") {
            this.consumelist = response.data.data
          } else {
            this.$message.error("身份过期，请重新登录")
            this.$router.push("/")
          }
        })
      },
      // 回到主菜单
			menu() {
				this.$router.push('/checkout')
			},
      // 刷新
			refresh() {
				this.keywords = ''
				this.name = ''
				this.loadPatient()
			},
      search() {
        let newArray = this.AllPatientList.filter(array => array.name.includes(this.name))
        newArray = newArray.filter(array => array.recordId.toString().includes(this.keywords))
        this.patientlist = newArray
      },

      updatebackid(row) {
        http.get('/medicines/back/'+row.id).then(response => {
          if (response.data.code === "SUCCESS") {
            this.$message.success("取消检查")
            this.selectbyrecordid(row)
          } else {
            this.$message.error(response.data.msg)
          }
        })
      },

      insertTemp(row){
        console.log(row)
        this.checkdto.id=""
        this.checkdto.results = ''
        this.inputVisible=true
        this.templist=row
        this.checkdto.id=row.id
      },
      insertResults(){
        console.log(this.checkdto)
        http.put('/checkouts/',this.checkdto).then(response => {
          if (response.data.code === "SUCCESS") {
            this.$message.success("录入成功")
            this.inputVisible=false
          } else {
            this.$message.error(response.data.msg)
          }
        })
      },
		}
	}
</script>

<style>
  .topbar{
    background-color: #409EFF;
    height: 50px;
    width: 100%;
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
  .userinfo{
    float: right;
    line-height: 50px;
    color: white;
  }
</style>
