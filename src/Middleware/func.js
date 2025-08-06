export const func=(state)=>(next)=>(action)=>
{
if(typeof action === 'function')
{
action()
}
else{
    next(action)
}
}