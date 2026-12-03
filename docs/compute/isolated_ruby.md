# Isolated Ruby

:::info Development
These instructions apply to a source revision that includes `bin/cenit-worker` and the `isolated-ruby` runner. Check the backend revision and image before configuring a worker.
:::

The development branch runs Ruby converters and saved Ruby algorithms in a gVisor container. The trusted worker starts the sandbox and handles authorized application access. Inside the sandbox, code receives JSON and returns a JSON-compatible value.

## Configure the worker

1. Use a trusted Linux worker host with Docker and the gVisor `runsc` runtime registered.
2. From the Cenit backend checkout, build the runner with `docker build -t cenit-isolated-ruby:develop isolated-ruby`.
3. Point the worker at the backend's MongoDB, Redis, and RabbitMQ virtual host. Set `CENIT_RUBY_SANDBOX_IMAGE=cenit-isolated-ruby:develop`.
4. Configure the backend for external RabbitMQ consumption with `CENIT_EXTERNAL_RABBIT_WORKER=1` and run `bundle exec ruby bin/cenit-worker` with the worker environment.

Follow the [worker setup in the Cenit source](https://github.com/cenit-io/cenit/tree/develop#rabbitmq-worker-with-gvisor) and the [runner guide](https://github.com/cenit-io/cenit/blob/develop/isolated-ruby/README.md) for deployment settings, verified lookup contracts, and test commands.

## Write a Ruby converter

Select a source and a destination data type. Use string keys to read the source and return writable fields for the destination schema:

```ruby
{
  'label' => source.fetch('name').upcase,
  'quantity' => source.fetch('units')
}
```

Cenit applies destination validation and the usual save options. The sandbox runs without external networking or application mounts. Use the worker-mediated interfaces documented for your revision when a converter needs permitted data lookups or access to saved algorithms.
