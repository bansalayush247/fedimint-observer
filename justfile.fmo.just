pg_start:
  ./scripts/pg_dev/start.sh

pg_stop:
  ./scripts/pg_dev/stop.sh

pg_backup:
  ./scripts/pg_dev/backup.sh

pg_restore BACKUP_FILE:
  ./scripts/pg_dev/restore.sh {{BACKUP_FILE}}

# run the backend server
run *ARGS:
  cargo run -p fmo_server {{ARGS}}

# Build, check, test, or lint one workspace package
build_package PACKAGE *ARGS:
  cargo build -p {{PACKAGE}} {{ARGS}}

check_package PACKAGE *ARGS:
  cargo check -p {{PACKAGE}} {{ARGS}}

test_package PACKAGE:
  cargo test -p {{PACKAGE}}

clippy_package PACKAGE *ARGS="--locked":
  cargo clippy -p {{PACKAGE}} {{ARGS}}

clippy_fix-package PACKAGE *ARGS="--locked --offline":
  cargo clippy -p {{PACKAGE}} {{ARGS}} --fix

# Run the workspace's Rust and Nix formatters
format:
  cargo fmt --all
  nixpkgs-fmt flake.nix
