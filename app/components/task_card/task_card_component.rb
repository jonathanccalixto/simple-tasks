class TaskCard::TaskCardComponent < ViewComponent::Base
  def initialize(task:, error: nil)
    @task = task
    @error = error
  end

  def user_info_present?
    @task.external_user_name.present? ||
      @task.external_company.present? ||
      @task.external_city.present?
  end
end
