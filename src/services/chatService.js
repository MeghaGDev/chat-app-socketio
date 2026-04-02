const Message = require('./../models/Message');

exports.saveMessage = async(data)=>{

    return await Message.create(data);
};

exports.getMessages = async()=>{
    return await Message.find().sort({createAt:1}).limit(50);
};