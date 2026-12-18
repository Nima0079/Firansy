# frozen_string_literal: true

class Api::V1::Statuses::ReactionsController < Api::V1::Statuses::BaseController
  before_action -> { doorkeeper_authorize! :write, :'write:statuses' }
  before_action :require_user!

  def create
    name = params[:name].to_s.strip

    raise Mastodon::ValidationError, 'Reaction name is required' if name.blank?
    raise Mastodon::ValidationError, 'Reaction name is too long' if name.length > 64

    reaction = @status.reactions.find_by(account: current_account, name: name)

    if reaction
      reaction.destroy!
    else
      @status.reactions.create!(account: current_account, name: name)
    end

    render json: reactions_json
  end

  private

  def reactions_json
    @status.reactions.reload.group_by(&:name).map do |name, list|
      {
        name: name,
        count: list.size,
        me: list.any? { |reaction| reaction.account_id == current_account.id },
      }
    end
  end
end