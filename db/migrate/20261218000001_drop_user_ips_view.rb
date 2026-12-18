# frozen_string_literal: true

class DropUserIpsView < ActiveRecord::Migration[8.0]
  def up
    safety_assured { execute 'DROP VIEW IF EXISTS user_ips' }
  end

  def down
    # The user_ips view was removed intentionally and is not recreated.
  end
end
