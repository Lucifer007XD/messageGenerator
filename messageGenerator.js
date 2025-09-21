let messagesClass = {
    _messages:[],
    get message(){
        if (this._messages.length <= 0){
            return "No Messages To print";
        }
        return this._messages[Math.floor(Math.random()*this.message.length)];
    },
    set message(msg){
        this._messages.push(msg);
    }
}


function setMessages(arr, obj){
    for (let i = 0; i < arr.length; i++ ){
        obj.setMessages(arr[i]);
    }
}

