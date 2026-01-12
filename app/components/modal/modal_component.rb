class Modal::ModalComponent < ViewComponent::Base
  def initialize(id:, title:, size: "md")
    @id = id
    @title = title
    @size = size
  end

  def size_classes
    case @size
    when "sm"
      "max-w-md"
    when "md"
      "max-w-md"
    when "lg"
      "max-w-2xl"
    when "xl"
      "max-w-4xl"
    else
      "max-w-md"
    end
  end
end
