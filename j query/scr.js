$(documet).ready(function(){
$('#add-btn').on('click',function(){
    var task= $('task-input').val();
    if(task){
        $('#task-list').append('<li><input type="checkbox">' + task + '<span class="delete">X</span></li>');
        $('#task-input').val("");
    }
});
});

$(document).on('click','delete', function(){
    $(this).parent().remove();
});

$(document).on('change','input[type="checkbox"]',function(){
    $(this).parent().toggleClass('completed');
});