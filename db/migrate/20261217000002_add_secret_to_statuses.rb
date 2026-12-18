class AddSecretToStatuses < ActiveRecord::Migration[8.0]
  disable_ddl_transaction!

  def change
    add_column :statuses, :secret, :boolean, default: false, null: false
    add_index :statuses, :secret, algorithm: :concurrently
  end
end