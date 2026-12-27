const nodemailer = require('nodemailer');
const config_module = require('./config.js');
//创建发送邮件代理
let transporter = nodemailer.createTransport({
    host: 'smtp.qq.com', // 邮箱服务提供商的SMTP服务器地址
    port: 465, // SMTP服务器端口号
    secure: true, // 使用SSL连接
    auth: {
        user: config_module.email_user, // 发送邮件的邮箱账号
        pass: config_module.email_pass, // 邮箱授权码或密码
    },
});

//发送邮件函数
function SendMail(mailOptions) {
    return new Promise((resolve, reject) => {
        transporter.sendMail(mailOptions, (error, info) => {
            if (error) {
                console.error('Error sending email:', error);
                reject(error);
            } else {
                console.log('Email sent:', info.response);
                resolve(info.response);
            }
        });
    });
}

module.exports = { SendMail };