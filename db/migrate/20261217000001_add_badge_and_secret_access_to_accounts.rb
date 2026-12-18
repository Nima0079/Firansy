class AddBadgeAndSecretAccessToAccounts < ActiveRecord::Migration[8.0]
  def change
    add_column :accounts, :badge, :string
    add_column :accounts, :can_view_secret, :boolean, default: false, null: false
  end
end