# frozen_string_literal: true

class DropUserIpsView < ActiveRecord::Migration[8.0]
  def change
    drop_view :user_ips
  end
end
