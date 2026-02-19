# Uncomment to store Terraform state in S3 (recommended for teams)
#
# terraform {
#   backend "s3" {
#     bucket         = "your-tf-state-bucket"
#     key            = "github-explorer/terraform.tfstate"
#     region         = "ap-southeast-1"
#     dynamodb_table = "your-tf-lock-table"
#   }
# }
