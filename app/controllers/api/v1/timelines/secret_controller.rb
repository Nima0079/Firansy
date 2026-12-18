# frozen_string_literal: true

class Api::V1::Timelines::SecretController < Api::V1::Timelines::BaseController
  before_action -> { doorkeeper_authorize! :read, :'read:statuses' }
  before_action :require_user!
  before_action :require_secret_access!

  PERMITTED_PARAMS = %i(limit).freeze

  def show
    @statuses = load_statuses
    render json: @statuses, each_serializer: REST::StatusSerializer, relationships: StatusRelationshipsPresenter.new(@statuses, current_user&.account_id)
  end

  private

  def require_secret_access!
    return if current_account.can_view_secret_feed?

    render json: { error: 'This method requires secret feed access' }, status: 403
  end

  def load_statuses
    preload_collection(secret_statuses, Status)
  end

  def secret_statuses
    Status.secret
          .without_reblogs
          .joins(:account)
          .merge(Account.without_suspended)
          .order(id: :desc)
          .to_a_paginated_by_id(limit_param(DEFAULT_STATUSES_LIMIT), params_slice(:max_id, :since_id, :min_id))
  end

  def next_path
    api_v1_timelines_secret_url next_path_params
  end

  def prev_path
    api_v1_timelines_secret_url prev_path_params
  end
end