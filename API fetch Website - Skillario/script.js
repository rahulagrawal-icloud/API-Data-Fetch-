fetch('https://jsonplaceholder.typicode.com/posts')
      .then(response => response.json())
      .then(json => json.forEach(function(ele , index){
       console.log(ele)
        // albumid.innerText=`${ele.albumId}`;
        // id.innerText=`${ele.id}`;
        // title.innerText=`${ele.title}`;
        // image.innerHtml=`<img src="${ele.url}">`;
        // thumbnail.innerText=`${ele.thumbnailUrl}`;
        var apiEle=document.querySelector("#apiData")
        apiEle.innerHTML+=`
            <article class="gallery-card">
                <span class="gallery-card__tag" id="albumid">Album Id :-${ele.userId}</span>
                <br>
                <span class="gallery-card__tag" id="id">Id :-${ele.id}</span>
                <h1 id="title">${ele.title}}</h1>
               
                <div class="gallery-card__body">
                    <h4 id="thumbnail">${ele.body}</h4>
                </div>
            </article>
        `;
       
      }))
     

