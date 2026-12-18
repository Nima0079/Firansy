class CreateStatusReactions < ActiveRecord::Migration[8.0]
  def change
    create_table :status_reactions do |t|
      t.bigint :status_id, null: false
      t.bigint :account_id, null: false
      t.string :name, null: false
      t.timestamps
    end

    add_index :status_reactions, [:status_id, :account_id, :name], unique: true, name: 'index_status_reactions_unique'
    add_index :status_reactions, :account_id
    add_foreign_key :status_reactions, :statuses, on_delete: :cascade, validate: false
    add_foreign_key :status_reactions, :accounts, on_delete: :cascade, validate: false
  end
end