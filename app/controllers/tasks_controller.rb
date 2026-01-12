class TasksController < ApplicationController
  before_action :set_task, only: [ :show, :sync_user, :toggle_completed ]

  def index
    @tasks = Task.order(created_at: :desc)
    @task = Task.new
  end

  def show
    respond_to do |format|
      format.html
      format.turbo_stream
    end
  end

  def new
    @task = Task.new
  end

  def create
    @task = Task.new(task_params)

    if @task.save
      respond_to do |format|
        format.turbo_stream
        format.html { redirect_to tasks_path, notice: "Task created successfully." }
      end
    else
      render :new, status: :unprocessable_entity
    end
  end

  def sync_user
    # Só sincroniza se ainda não tiver usuário
    if @task.external_user_name.blank?
      user_id = (Time.current.sec % 10) + 1
      result = UserSyncService.new(@task, user_id).sync

      if result[:success]
        @task.reload
        respond_to do |format|
          format.turbo_stream
          format.html { redirect_to tasks_path }
        end
      else
        head :unprocessable_entity
      end
    else
      head :ok
    end
  end

  def toggle_completed
    @task.update(completed: !@task.completed)
    respond_to do |format|
      format.turbo_stream
      format.html { redirect_to tasks_path }
    end
  end

  private

  def set_task
    @task = Task.find(params[:id])
  end

  def task_params
    params.require(:task).permit(:title, :completed)
  end
end
