# Clear existing tasks
Task.destroy_all

# Create sample tasks
Task.create!([
  {
    title: "Implementar autenticação de usuários",
    completed: false
  },
  {
    title: "Criar dashboard administrativo",
    completed: true
  },
  {
    title: "Integração com API de pagamento",
    completed: false
  }
])

puts "Created #{Task.count} tasks"
