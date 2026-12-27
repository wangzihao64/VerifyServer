const grpc = require('@grpc/grpc-js');
const message_proto = require('./proto');
const config_module = require('./config');
const const_module = require('./const');
const { v4: uuidv4 } = require('uuid');
const email_module = require('./email');
async function GetVerifyCode(call, callback) {
    console.log('email is ' + call.request.email);
    try{
        let uniqueId = uuidv4();
        console.log('uniqueId is ' + uniqueId);
        let text_str = "验证码为：" + uniqueId + "，请在3分钟内使用。";
        //发送邮件
        let mailOptions = {
            from: config_module.email_user,
            to: call.request.email,
            subject: '验证码',
            text: text_str,
        };
        let send_result = await email_module.SendMail(mailOptions);
        console.log('send_result is ' + send_result);
        callback(null,{email: call.request.email,error:const_module.Errors.Success});
    }catch(err){
        console.error('Error sending email:', err);
        callback(null,{email: call.request.email,error:const_module.Errors.Exception});
    }
}
function main(){
    var server = new grpc.Server();
    server.addService(message_proto.VarifyService.service, {GetVarifyCode: GetVerifyCode});
    server.bindAsync('127.0.0.1:50051', grpc.ServerCredentials.createInsecure(), () => {
        server.start();
        console.log('grpc server started on port 50051');
    })
}
main()