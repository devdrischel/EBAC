$(document).ready(function() {
  
  $("#taskForm").submit(function(e) {
    e.preventDefault(); // evita o reload da página
    
    let taskName = $("#taskInput").val().trim();
    if(taskName !== "") {
      let li = $("<li></li>").text(taskName);
      $("#taskList").append(li);
      
      // Limpa o campo
      $("#taskInput").val("");
    }
  });
  
  // Adiciona o efeito de "completado" ao clicar na tarefa
  $("#taskList").on("click", "li", function() {
    $(this).toggleClass("completed");
  });
});
