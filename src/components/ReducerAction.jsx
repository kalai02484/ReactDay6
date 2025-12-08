export default function ReducerAction(val, action) {
    // console.log(val);
    // console.log(action); 

    switch(action.type){
        case "ADD":
            return val + action.payload;
        case "SUB":
            return val - action.payload;
        default:
            return val;
    }   
}