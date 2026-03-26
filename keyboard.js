function display(alph){
     if (typeof alph === "string") {
        if (isCaps) {
            result.value += alph.toUpperCase();
        } else {
            result.value += alph.toLowerCase();
        }
    } else {
        result.value += alph;
    }
}

function removelast(){
    result.value=result.value.slice(0,-1)
}

function doublespace(){
    result.value+="  "
}

function space(){
    result.value+=" "
}

function nextLine(){
    result.value+="\n"
}


let isCaps = false;

function capital() {
    isCaps = !isCaps;
}