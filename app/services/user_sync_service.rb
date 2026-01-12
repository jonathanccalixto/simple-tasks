class UserSyncService
  include HTTParty
  base_uri "https://jsonplaceholder.typicode.com"

  def initialize(task, user_id = 1)
    @task = task
    @user_id = user_id
  end

  def sync
    response = self.class.get("/users/#{@user_id}")

    if response.success?
      update_task_from_api(response)
      { success: true, task: @task }
    else
      { success: false, error: "Failed to fetch user data" }
    end
  rescue StandardError => e
    { success: false, error: e.message }
  end

  private

  def update_task_from_api(response)
    user_data = response.parsed_response

    @task.update(
      external_user_name: user_data["name"],
      external_company: user_data.dig("company", "name"),
      external_city: user_data.dig("address", "city")
    )
  end
end
