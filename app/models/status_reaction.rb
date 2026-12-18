# frozen_string_literal: true

class StatusReaction < ApplicationRecord
  belongs_to :status
  belongs_to :account

  validates :name, presence: true, length: { maximum: 64 }
  validates :name, uniqueness: { scope: [:status_id, :account_id] }
end