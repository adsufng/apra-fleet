export async function main(context) {
    const { agent, args } = context;
    if (!args.batch) return args.result;

    const items = await context[args.batch](
        ['missing', 'fleet-dev'],
        (member_name) => agent('hello', { member_name }),
        { continueOnError: true }
    );
    return { items, ...args.result };
}
