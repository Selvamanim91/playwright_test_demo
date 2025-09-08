import{selva} from "./myfixture"
selva("fixture demo",async({age,email})=>{
    console.log(age+10,email.toUpperCase())

})