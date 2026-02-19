output "api_url" {
  description = "Paste this into frontend/src/github.js as API_URL"
  value       = aws_apigatewayv2_stage.default.invoke_url
}

output "lambda_name" {
  description = "Lambda function name"
  value       = aws_lambda_function.main.function_name
}
