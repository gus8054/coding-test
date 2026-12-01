#include <bits/stdc++.h>
using namespace std;

int main() {
    int a, b, c;
    cin >> a >> b >> c;
    int sum = a + b + c;
    int avg = sum / 3;
    int result = sum - avg;
    cout << sum << endl << avg << endl << result;

    return 0;
}