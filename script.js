$(document).ready(function() {
  
  $("#taskForm").submit(function(e) {
    e.preventDefault();
    
    let taskName = $("#taskInput").val().trim();
    if(taskName !== "") {
      let li = $("<li></li>").text(taskName);
      $("#taskList").append(li);
      
      $("#taskInput").val("");
    }
  });
  
  $("#taskList").on("click", "li", function() {
    $(this).toggleClass("completed");
  });
});
