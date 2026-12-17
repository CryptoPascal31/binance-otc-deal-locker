import type { ICommandResult, ITransactionDescriptor } from "@kadena/client";
import { useClient } from "use-pact";

export function check_res(resp:ICommandResult) : ICommandResult
{
  if(resp?.result?.status !== 'success')
    {console.warn(resp); throw Error(`Tx error:${resp?.result?.error?.message}`);}
  else
    return resp
}

export function useSubmit()
{
  const client = useClient();
  return client.submitOne
}

export function useGetStatus(checked:boolean): (desc:ITransactionDescriptor) => Promise<ICommandResult>
{
  const client = useClient();
  return (desc:ITransactionDescriptor) => client.pollStatus(desc, {timeout:300_000, interval:5_000})
                                                .then(x => x[desc.requestKey])
                                                .then(checked ? check_res : (x)=>x)
}