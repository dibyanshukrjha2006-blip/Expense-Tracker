document.addEventListener('DOMContentLoaded',function(){
     let tasks=JSON.parse(localStorage.getItem('tasks'))||[];   
     tasks.forEach(task=>{
        console.log(task);
     })
     
    let t=0;
    document.getElementById('btn').addEventListener('click',function(){
        let el=document.createElement('li');
         el.innerHTML=`<span>${document.getElementById('text1').value}- Rs${document.getElementById('text2').value}</span>
         <button id='del'>Delete</button>`
        
         const task={
            id:Date.now(),
            name:document.getElementById('text1').value,
            price:document.getElementById('text2').value
         }
        document.getElementById('list').appendChild(el);
        tasks.push(task);
          local();
       t+=Number(task.price);
         document.getElementById('total').textContent="TOTAL: "+t.toString();
    
         el.querySelector(`#del`).addEventListener('click',function(){
           t-=Number(task.price);
            document.getElementById('total').textContent="TOTAL "+t.toString();
            tasks=tasks.filter(t=>t.id!==task.id);
            el.remove();
            local();
         })
        })
        let s=0;
        tasks.forEach(task=>{
            s+=Number(task.price);
        })
        document.getElementById('total').textContent="TOTAL: "+s.toString();
        document.getElementById('prev').addEventListener('click',function(){
            console.log(t);
            let total=0;
            let c=0;
             tasks.forEach(task => {
                let el=document.createElement('li');
         el.innerHTML=`<span>${task.name}- Rs${task.price}</span>
         <button id='delete'>Delete</button>`
             document.getElementById('list').appendChild(el);
             
              el.querySelector(`#delete`).addEventListener('click',function(){
          total+=Number(task.price);
          
          document.getElementById('total').textContent="TOTAL "+(s-total).toString();
       
            tasks=tasks.filter(t=>t.id!==task.id);
            el.remove();
            local();
         })
          
        })
       
    })
    function local(){
        localStorage.setItem('tasks',JSON.stringify(tasks));
    }

})